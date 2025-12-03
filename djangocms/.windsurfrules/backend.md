---
trigger: model_decision
description: Use this everytime you're working on the django backend
---

Rules:
- Use django restframework to expose endpoints via API
- we will not be using django templates. this is an API backend
- Make sure to protect sensitive routes for authenticated users only
- Use celery where neccessary
- Use django signals when neccessary