import json


def execute():
    with open("./pipeline_scripts/payload.json", 'r') as file:
        payload = json.load(file)
        branch = ""

        if (payload["action"] != "closed" and payload["action"] != "opened"):
            branch = "null"

        if (payload["action"] == "closed" and payload["pull_request"]["merged"] == True and payload["pull_request"]["base"]["ref"] == "master"):
            branch = "master"
        else:
            branch = payload["pull_request"]["head"]["ref"]

        print(";" + branch)


execute()
