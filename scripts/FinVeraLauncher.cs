using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;

[assembly: AssemblyTitle("FinVera Launcher")]
[assembly: AssemblyProduct("FinVera")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class FinVeraLauncher
{
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)]
    private static extern IntPtr CreateJobObject(IntPtr attributes, string name);
    [DllImport("kernel32.dll")]
    private static extern bool SetInformationJobObject(IntPtr job, int type, ref JobLimits limits, uint size);
    [DllImport("kernel32.dll")]
    private static extern bool AssignProcessToJobObject(IntPtr job, IntPtr process);
    [DllImport("kernel32.dll")]
    private static extern bool CloseHandle(IntPtr handle);

    [StructLayout(LayoutKind.Sequential)]
    private struct BasicLimits
    {
        public long ProcessTime, JobTime;
        public uint Flags;
        public UIntPtr MinimumWorkingSet, MaximumWorkingSet;
        public uint ActiveProcessLimit;
        public UIntPtr Affinity;
        public uint PriorityClass, SchedulingClass;
    }
    [StructLayout(LayoutKind.Sequential)]
    private struct IoCounters
    {
        public ulong ReadOperations, WriteOperations, OtherOperations, ReadBytes, WriteBytes, OtherBytes;
    }
    [StructLayout(LayoutKind.Sequential)]
    private struct JobLimits
    {
        public BasicLimits Basic;
        public IoCounters Io;
        public UIntPtr ProcessMemory, JobMemory, PeakProcessMemory, PeakJobMemory;
    }

    private static string Quote(string value)
    {
        return "\"" + value.Replace("\"", "\\\"") + "\"";
    }

    private static string FindNode(string root)
    {
        string local = Path.Combine(root, "runtime", "node.exe");
        if (File.Exists(local)) return local;
        foreach (string entry in (Environment.GetEnvironmentVariable("PATH") ?? "").Split(';'))
        {
            try
            {
                string candidate = Path.Combine(entry.Trim('"'), "node.exe");
                if (File.Exists(candidate)) return Path.GetFullPath(candidate);
            }
            catch (ArgumentException) { }
        }
        string installed = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "nodejs", "node.exe");
        if (File.Exists(installed)) return installed;
        throw new FileNotFoundException("Install Node.js 20.9 or newer, then double-click FinVera.exe again.");
    }

    private static int Main(string[] args)
    {
        IntPtr job = IntPtr.Zero;
        try
        {
            Console.Title = "FinVera Launcher";
            string root = AppDomain.CurrentDomain.BaseDirectory;
            string script = Path.Combine(root, "scripts", "launch.cjs");
            if (!File.Exists(script)) throw new FileNotFoundException("Keep FinVera.exe inside the FinVera project folder, next to the scripts folder.");
            string arguments = Quote(script);
            foreach (string arg in args) arguments += " " + Quote(arg);
            // Closing this window must also stop every server worker.
            job = CreateJobObject(IntPtr.Zero, null);
            JobLimits limits = new JobLimits();
            limits.Basic.Flags = 0x2000; // JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
            if (job == IntPtr.Zero || !SetInformationJobObject(job, 9, ref limits, (uint)Marshal.SizeOf(typeof(JobLimits))))
                throw new InvalidOperationException("Windows could not prepare the application launcher.");
            Console.CancelKeyPress += delegate(object sender, ConsoleCancelEventArgs e) { e.Cancel = true; };
            using (Process process = Process.Start(new ProcessStartInfo(FindNode(root), arguments) {
                WorkingDirectory = root, UseShellExecute = false, CreateNoWindow = false
            }))
            {
                if (!AssignProcessToJobObject(job, process.Handle))
                {
                    process.Kill();
                    throw new InvalidOperationException("Windows could not attach the application to its launcher.");
                }
                process.WaitForExit();
                if (process.ExitCode != 0 && !Console.IsInputRedirected)
                {
                    Console.WriteLine("\nPress any key to close this window.");
                    Console.ReadKey(true);
                }
                return process.ExitCode;
            }
        }
        catch (Exception error)
        {
            Console.Error.WriteLine("Could not launch FinVera: " + error.Message);
            if (!Console.IsInputRedirected) { Console.WriteLine("Press any key to close."); Console.ReadKey(true); }
            return 1;
        }
        finally { if (job != IntPtr.Zero) CloseHandle(job); }
    }
}
