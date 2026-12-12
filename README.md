\# Student Management System



A full-stack Student Management System built using \*\*React.js, Tailwind CSS, Django, and Django REST Framework\*\*. The application provides a web-based interface for managing student information with a React frontend and Django backend.



\## Features



\- User Login and Registration

\- Student Management Dashboard

\- Add and manage student records

\- Student information table

\- React-based responsive user interface

\- Django REST API backend

\- SQLite database (default Django database)



\## Technologies Used



\### Frontend

\- React.js

\- Vite

\- Tailwind CSS

\- JavaScript

\- Axios



\### Backend

\- Python

\- Django

\- Django REST Framework

\- SQLite



\## Project Structure



```text

StudentManagementSystem/

│

├── backend/

│   ├── config/

│   ├── students/

│   ├── manage.py

│   └── requirements.txt

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── components/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── main.jsx

│   ├── package.json

│   └── vite.config.js

│

└── .gitignore

```



\## Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/chandrasekharkanakambakam-art/student-management-system.git

cd student-management-system

```



\### 2. Backend Setup



Open a terminal:



```bash

cd backend

py -m venv venv

```



Activate the virtual environment in Windows PowerShell:



```powershell

.\\venv\\Scripts\\Activate.ps1

```



Install backend dependencies:



```bash

pip install django djangorestframework django-cors-headers

```



Apply migrations:



```bash

py manage.py migrate

```



Create a Django admin account:



```bash

py manage.py createsuperuser

```



Start the Django server:



```bash

py manage.py runserver

```



Backend URL:



http://127.0.0.1:8000/



\### 3. Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Frontend URL:



http://localhost:5173/



\## Running the Project



1\. Start the Django backend.

2\. Start the React frontend in another terminal.

3\. Open the frontend URL in your browser.

4\. Register or log in and access the student management interface.



\## Screenshots



Add your project screenshots here after capturing the application.



\## Author



\*\*Chandra Sekhar\*\*



GitHub: \[chandrasekharkanakambakam-art](https://github.com/chandrasekharkanakambakam-art)



\## License



This project is created for educational and portfolio purposes.

