---
trigger: model_decision
description: Use this when making auth API calls to the django backend
---

Rules:
- django restframework was used to expose auth endpoints via API
- Auth was implemented using dj_rest_auth and as such, routes are standard
- Use async/await (no callback hell)