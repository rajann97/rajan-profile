RENDER DEPLOYMENT SETTINGS

Service type: Web Service
Runtime/Language: Python 3
Build command: pip install -r requirements.txt
Start command: gunicorn app:app

Make sure index.html and the assets folder are in the repository root.
Add your rajan.jpg profile image to the same root folder if you use it.
The app serves your portfolio page through Flask.
This is a basic Flask web app; it does not yet include a database or contact-form API.
