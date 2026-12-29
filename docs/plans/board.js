/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLabsGaming/MyGameServer",
  "generated": "2026-12-29T20:40:28Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "master",
    "sha": "ac3135e"
  },
  "links": {},
  "systems": [],
  "groups": [
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 15,
      "title": "Move to Kotlin 2 so the server can log through kotlin-logging",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 19,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 0
    },
    {
      "issue": 19,
      "title": "Move to gametools 7.0.0 and its wire format",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 20,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 166,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "repo": "SpartanLabsGaming/MyGameClient",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 1
    }
  ],
  "roadmap": [],
  "unscheduled": [
    {
      "issue": 20,
      "title": "The deployment fails without a message when its machine does not answer",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 19,
      "title": "Move to gametools 7.0.0 and its wire format",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 18,
      "title": "A state board for the repository",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 17,
      "title": "Set a Java floor apart from the toolchain",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 16,
      "title": "Group imports as the Commenting page sets out",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 15,
      "title": "Move to Kotlin 2 so the server can log through kotlin-logging",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 13,
      "title": "Main.kt reports events and failures with println instead of a logger",
      "labels": [
        "bug"
      ],
      "created": "2026-11-11",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 12,
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "labels": [],
      "created": "2026-11-08",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 7,
      "title": "Replace hand-rolled game loop with GameTools SimulationLoop",
      "labels": [
        "enhancement"
      ],
      "created": "2026-09-06",
      "system": null,
      "unassigned": true
    }
  ],
  "issues": [
    {
      "issue": 1,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-09-03",
      "closedAt": "2026-09-04",
      "title": "Client command handlers mutate game state from GameServer listener threads"
    },
    {
      "issue": 6,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-09-06",
      "closedAt": "2026-09-07",
      "title": "Address client commands by stable entity id (GameTools 3.1.0)"
    },
    {
      "issue": 7,
      "state": "OPEN",
      "created": "2026-09-06"
    },
    {
      "issue": 12,
      "state": "OPEN",
      "created": "2026-11-08"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-11-11"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 20,
      "state": "OPEN",
      "created": "2026-12-25"
    }
  ]
}
);
