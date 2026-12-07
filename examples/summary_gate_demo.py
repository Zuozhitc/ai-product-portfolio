"""New portfolio illustration with synthetic fixtures; not production source.

No API, network, filesystem access or internal formatting rules.
Run: python examples/summary_gate_demo.py
"""
import json
import sys


def check(text):
    """Deliberately simple public demo rules, not actual report specifications."""
    paragraphs = [line.strip() for line in text.splitlines() if line.strip()]
    problems = []
    if len(paragraphs) != 2:
        problems.append("demo_requires_two_paragraphs")
    if len(set(paragraphs)) != len(paragraphs):
        problems.append("repeated_paragraph")
    if any(line.endswith(("...", "…")) for line in paragraphs):
        problems.append("possible_truncation")
    if not paragraphs:
        problems.append("empty_output")
    return problems


def process(generate, max_attempts=2):
    if max_attempts < 1:
        raise ValueError("max_attempts must be positive")
    feedback, trace = [], []
    for attempt in range(1, max_attempts + 1):
        text = generate(list(feedback))
        feedback = check(text)
        trace.append({"attempt": attempt, "problems": list(feedback)})
        if not feedback:
            return {"status": "accepted", "text": text, "trace": trace}
    return {"status": "skipped", "text": None, "trace": trace}


def fixture(*responses):
    values = iter(responses)
    return lambda _feedback: next(values)


def demo():
    valid = "虚构工具新增了离线整理功能。\n体验范围仅为合成素材，不代表真实产品。"
    cases = {
        "valid": (fixture(valid), "accepted", 1),
        "retry_recovers": (fixture("单段合成输出", valid), "accepted", 2),
        "retries_exhausted": (fixture("重复\n重复", "仍然不完整…"), "skipped", 2),
        "empty_then_recovers": (fixture("", valid), "accepted", 2),
    }
    results = {}
    for name, (generate, expected, attempts) in cases.items():
        result = process(generate)
        assert result["status"] == expected, name
        assert len(result["trace"]) == attempts, name
        if expected == "skipped":
            assert result["text"] is None, name
        results[name] = result
    print(json.dumps({"mode": "synthetic_portfolio_demo", "cases": results}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    demo()
