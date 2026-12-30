# eMate

A mentor-finding web app. People sign up as a mentor or a seeker, and seekers can find the mentors nearest to them.

## What works

- Register, log in and reset a password by email link (JWT, bcrypt)
- Addresses are turned into coordinates, and mentors are sorted by distance with PostGIS
- Connection requests: send, accept, list and remove
- Mentor and seeker profiles, with different access per role

The backend covers all of this. The frontend is partly done: home page, login, sign-up form, nearest-mentor search and mentor profile with a map. The sign-up form does not send the profile picture yet, and the own-profile page still shows placeholder data.

## Stack

- **Backend:** Node.js, Express, Sequelize, PostgreSQL with PostGIS, Joi, Multer, Nodemailer
- **Frontend:** React, Vite, Redux Toolkit, Formik, Tailwind CSS, Google Maps

## Run it

You need Node.js, a PostgreSQL database with the PostGIS extension, a Google Maps API key and a [Mailtrap](https://mailtrap.io) sandbox login for the reset emails.

```bash
cd backend
npm install
cp .env.example .env   # fill in the values
npm run dev            # http://localhost:3333
```

```bash
cd frontend
npm install
cp .env.example .env   # add the Google Maps key
npm run dev            # http://localhost:5173
```

## License

You're welcome to read the code and learn from it. If you'd like to use it in your own project, please send me a message first. I'm happy to hear from you. The details are in the [LICENSE](LICENSE) file.
