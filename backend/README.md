# towelrr Python API

Python 3.12+ and Django 5.2 LTS. From backend/, create and activate a virtual environment, install requirements, copy .env.example to .env, and set a strong unique DJANGO_SECRET_KEY and POSTGRES_PASSWORD. Generate a secret with python -c "import secrets; print(secrets.token_urlsafe(64))".

```sh
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
docker compose up -d --wait
python manage.py check
python manage.py migrate
python manage.py createsuperuser
python manage.py test
python manage.py runserver
```

API: http://127.0.0.1:8000/api/v1/health/ (process health only, not database readiness).
Admin: http://127.0.0.1:8000/admin/

PostgreSQL is local-only in Compose. For production use a separate Python host, HTTPS, production secrets, restricted origins/hosts, secure proxy configuration, static file serving, backups and database readiness monitoring. Never expose Django's development server publicly. No commerce models or customer authentication endpoints yet. Decide on a custom customer user model before production migrations.

React remains at the repository root and its Cloudflare Workers configuration is unchanged.
