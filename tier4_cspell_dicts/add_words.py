import subprocess
from json import loads, load, dump


def main() -> None:
    result = subprocess.run(
        ["npx", "cspell", "lint", "--reporter", "@cspell/cspell-json-reporter", "."],
        capture_output=True,
        text=True,
    )
    cspell_result = loads(result.stdout)
    unknown_words = set()
    for issue in cspell_result["issues"]:
        unknown_words.add(issue["text"])

    with open(".cspell.json", "r+") as f:
        cspell_config = load(f)
        existing_words = set(cspell_config.get("words", []))
        new_words = sorted(existing_words.union(unknown_words))
        cspell_config["words"] = new_words
        f.seek(0)
        dump(cspell_config, f, indent=2, ensure_ascii=False)
        f.truncate()


if __name__ == "__main__":
    main()
