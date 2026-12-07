"""New synthetic portfolio demo; no devices, apps, files or real questions.

Run: python examples/batch_recovery_demo.py
"""
import json
import sys


def run_demo(max_rounds=2):
    if max_rounds < 1:
        raise ValueError("max_rounds must be positive")
    tasks = ["sample-a/app-a", "sample-a/app-b", "sample-b/app-a", "sample-b/app-b"]
    # This set stands for observed artifacts, not an assumed success flag.
    artifacts = {tasks[0]}
    labels = {task: "pending" for task in tasks}
    labels[tasks[0]] = "done"
    labels[tasks[2]] = "done"  # Deliberately stale state: artifact is absent.
    initial_mismatches = [task for task in tasks if labels[task] == "done" and task not in artifacts]
    calls, trace = [], []
    for round_no in range(1, max_rounds + 1):
        pending = [task for task in tasks if task not in artifacts]
        if not pending:
            break
        for task in pending:
            labels[task] = "pending"
            calls.append(task)
            succeeds = task == tasks[2] or (task == tasks[1] and round_no > 1)
            if succeeds:
                artifacts.add(task)
                labels[task] = "done"
            else:
                labels[task] = "needs_attention"
            trace.append({"round": round_no, "task": task, "artifact_present": task in artifacts})
    missing = [task for task in tasks if task not in artifacts]
    assert tasks[0] not in calls, "Existing artifact should not run again"
    assert calls.count(tasks[2]) == 1, "Recovered task should not run again"
    assert tasks[2] in initial_mismatches, "Stale success must be detected"
    if max_rounds >= 2:
        assert missing == [tasks[3]], "Persistent failure must remain visible"
    return {"mode": "synthetic_portfolio_demo", "initial_state_mismatches": initial_mismatches,
            "status": "needs_attention" if missing else "complete", "missing": missing, "trace": trace}


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(run_demo(), ensure_ascii=False, indent=2))
