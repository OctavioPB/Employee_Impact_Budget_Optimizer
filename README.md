# EIBO · Employee Impact & Budget Optimizer

> **Make workforce budget decisions with the full picture, and keep people in charge of every one of them.**

[![CI](https://github.com/OctavioPB/Employee_Impact_Budget_Optimizer/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/OctavioPB/Employee_Impact_Budget_Optimizer/actions/workflows/ci.yml)
![Status: Working prototype](https://img.shields.io/badge/status-Working%20prototype-C8982A?style=flat-square)
![Python 3.11+](https://img.shields.io/badge/Python%203.11%2B-003366?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-003366?style=flat-square)
![React 18](https://img.shields.io/badge/React%2018-003366?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-003366?style=flat-square)
![PuLP](https://img.shields.io/badge/PuLP-003366?style=flat-square)
![SHAP](https://img.shields.io/badge/SHAP-003366?style=flat-square)
![License: MIT](https://img.shields.io/badge/license-MIT-555555?style=flat-square)

EIBO is decision support for leaders who must balance a budget without losing critical knowledge. It shows each option's impact, risk and trade-offs. It does not make workforce decisions: the machine suggests, people decide, and every override is recorded.

## The problem

Workforce budgets are among the most consequential decisions in a company, and they are often made with a spreadsheet and little time. Cuts can remove the only person who knows a critical system, or break the link between two teams, and nobody notices until later.

## What it does

| Feature | What it gives you |
|---|---|
| **Impact score** | A 0–100 view of performance, collaboration, skills and replacement cost, with the reasons behind it |
| **Budget simulator** | The scenario that preserves the most impact within a budget, with rules for leadership and critical skills |
| **Collaboration map** | The people whose departure would disconnect teams |
| **Retention risk** | Who may leave, and the main factors |
| **Stress tests** | What happens after a departure, a budget cut or a chain of resignations |
| **Pay equity and bias audit** | Pay gaps, plus fairness checks on the model's own results |
| **Decision room** | Shared sessions with roles, comments and sign-off |
| **Works with Claude** | An MCP server so managers can ask questions in plain language |

Every capability is described in [Features](docs/FEATURES.md).

## See it in action

All data is synthetic.

![EIBO platform overview](docs/images/screenshots/overview.png)

| | |
|---|---|
| ![Optimization Simulator](docs/images/screenshots/simulation.png)<br>**Simulator:** a scenario at 80 % of current spend | ![Retention Risk](docs/images/screenshots/predictive.png)<br>**Retention risk:** risk level and main factor |
| ![Pay equity](docs/images/screenshots/compensation.png)<br>**Pay equity:** market comparison and adjusted gaps | ![Bias Audit](docs/images/screenshots/fairness.png)<br>**Bias audit:** checks on simulated outcomes |

More screens are in the [screenshot folder](docs/images/screenshots).

## How it works

```mermaid
flowchart LR
    A[HR, performance and<br/>collaboration data] --> B[Impact and<br/>risk scores]
    B --> C[Optimizer compares<br/>scenarios]
    C --> D[Leaders review<br/>and override]
    D --> E[Audit trail]
```

Everything runs on your own infrastructure. Personal data is masked according to each user's role.

## Quick start

You need Docker.

```bash
git clone https://github.com/OctavioPB/Employee_Impact_Budget_Optimizer.git
cd Employee_Impact_Budget_Optimizer
cp .env.example .env          # set the database password and SECRET_KEY
docker-compose up -d
```

Open `http://localhost:3000`. The app starts with three fictional companies.

## Built with

Python · FastAPI · React · PostgreSQL · PuLP (optimization) · NetworkX (graphs) · scikit-learn and SHAP · Prophet · Ollama (local AI)

## Status and limits

- Working prototype on synthetic data, with over 700 automated tests.
- Scores are estimates that depend on the quality of the input data. They should never be the only basis for a decision about a person.
- Fairness checks use synthetic groups. Real use needs legal review in your jurisdiction.

## Documentation

| Document | What you will find |
|---|---|
| [Business value](docs/BUSINESS_VALUE.md) | Which decisions EIBO informs, and what it does not do |
| [Features](docs/FEATURES.md) | Principles, every capability and the demo companies |
| [Setup](docs/SETUP.md) | Docker, local installation and key commands |
| [Architecture](docs/ARCHITECTURE.md) | How the system fits together |
| [Applied AI](docs/APPLIED_AI.md) | Models, methods and their limits |
| [API and MCP](docs/API.md) | Public API, SDKs and use from Claude · [MCP guide](docs/MCP_SERVER.md) |
| [Engineering](docs/ENGINEERING.md) | Conventions and CI · [Testing](docs/TESTING.md) · [Technical reference](docs/TECHNICAL_REFERENCE.md) |
| [Lessons learned](docs/LESSONS_LEARNED.md) | What went wrong and what changed |
| [Thesis](docs/thesis/README.md) | Academic review of the platform: design, audit, evaluation and limits · [PDF](docs/thesis/Thesis.pdf) · [PDF en español](docs/thesis/Thesis-esp.pdf) |

## License

MIT. See [LICENSE](LICENSE).

---

<div align="center">

**OPB** · *From Pipeline to Decision*

[Octavio Pérez Bravo](https://github.com/OctavioPB) · Data & AI Strategy Architect

</div>
