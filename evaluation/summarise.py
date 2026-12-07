"""Summarise the recorded candidate ranks for the Auckland offline comparison."""

import csv
from pathlib import Path


def print_scores(label, rows):
    print(f"\n{label} ({len(rows)} photos)")
    for model in ("waikato", "bioclip"):
        ranks = [int(row[f"{model}_rank"]) for row in rows if row[f"{model}_rank"]]
        first = ranks.count(1)
        top_three = sum(1 <= rank <= 3 for rank in ranks)
        print(f"  {model:8}  first {first}/{len(rows)}    top three {top_three}/{len(rows)}")


def main():
    data_file = Path(__file__).with_name("observations.csv")
    with data_file.open(encoding="utf-8-sig", newline="") as source:
        rows = list(csv.DictReader(source))
    if len({row["id"] for row in rows}) != len(rows):
        raise ValueError("Observation IDs must be unique")
    labelled = [row for row in rows if row["group"] in ("bird", "plant")]
    shared = [row for row in labelled if row["waikato_covered"] == row["bioclip_covered"] == "True"]
    print_scores("All labelled observations", labelled)
    print_scores("Species in both catalogues", shared)
    for group in ("bird", "plant"):
        print_scores(group.capitalize(), [row for row in labelled if row["group"] == group])
    controls = [row for row in rows if row["group"] == "control"]
    print(f"\nSynthetic controls ({len(controls)} photos)")
    for model in ("waikato", "bioclip"):
        flagged = sum(row[f"{model}_accepted"] == "False" for row in controls)
        print(f"  {model:8}  low confidence or no match {flagged}/{len(controls)}")


if __name__ == "__main__":
    main()
