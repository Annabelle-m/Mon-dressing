#!/usr/bin/env python3
"""Applique la configuration d'authentification Supabase (URLs, emails, SMTP, Google).

Variables d'environnement requises :
  SUPABASE_ACCESS_TOKEN  jeton personnel (supabase.com/dashboard/account/tokens)
  SUPABASE_PROJECT_REF   référence du projet (ex. uaptmpewtbrfpkyqdurk)
  SITE_URL               URL du site (ex. https://mondressing-seven.vercel.app)
Optionnelles :
  SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM_EMAIL, SMTP_FROM_NAME
  GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
"""
import json
import os
import urllib.request
from pathlib import Path

TEMPLATES_DIR = Path(__file__).resolve().parent.parent / "supabase" / "email-templates"
API = "https://api.supabase.com/v1/projects/{ref}/config/auth"
TEMPLATES = {
    "confirmation": ("confirm-signup.html", "Confirmez votre adresse email – Mon Dressing"),
    "recovery": ("reset-password.html", "Réinitialisez votre mot de passe – Mon Dressing"),
    "magic_link": ("magic-link.html", "Votre lien de connexion – Mon Dressing"),
}


def build_payload() -> dict:
    site_url = os.environ["SITE_URL"].rstrip("/")
    payload = {"site_url": site_url, "uri_allow_list": f"{site_url}/**,http://localhost:5173/**"}
    for key, (filename, subject) in TEMPLATES.items():
        payload[f"mailer_subjects_{key}"] = subject
        payload[f"mailer_templates_{key}_content"] = (TEMPLATES_DIR / filename).read_text(encoding="utf-8")
    if os.environ.get("SMTP_HOST"):
        payload.update(
            external_email_enabled=True,
            smtp_host=os.environ["SMTP_HOST"],
            smtp_port=os.environ.get("SMTP_PORT", "465"),
            smtp_user=os.environ["SMTP_USER"],
            smtp_pass=os.environ["SMTP_PASS"],
            smtp_admin_email=os.environ["SMTP_FROM_EMAIL"],
            smtp_sender_name=os.environ.get("SMTP_FROM_NAME", "Mon Dressing"),
        )
    if os.environ.get("GOOGLE_CLIENT_ID"):
        payload.update(
            external_google_enabled=True,
            external_google_client_id=os.environ["GOOGLE_CLIENT_ID"],
            external_google_secret=os.environ["GOOGLE_CLIENT_SECRET"],
        )
    return payload


def main() -> None:
    request = urllib.request.Request(
        API.format(ref=os.environ["SUPABASE_PROJECT_REF"]),
        data=json.dumps(build_payload()).encode(),
        method="PATCH",
        headers={
            "Authorization": f"Bearer {os.environ['SUPABASE_ACCESS_TOKEN']}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(request) as response:
        print("OK", response.status)


if __name__ == "__main__":
    main()
