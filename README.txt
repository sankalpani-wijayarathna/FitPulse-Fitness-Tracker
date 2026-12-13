FitPulse – PHP + MySQL version

REQUIREMENTS: XAMPP (or any PHP 8+ and MySQL/MariaDB).

1. Copy this whole folder to  C:\xampp\htdocs\fitpulse   (Mac/Linux: /opt/lampp/htdocs/fitpulse)
2. Start Apache and MySQL in the XAMPP Control Panel.
3. Create the database: open http://localhost/phpmyadmin -> Import -> choose schema.sql -> Go.
   (or run:  mysql -u root < schema.sql)
4. If your MySQL root user has a password, edit api/db.php.
5. Open  http://localhost/fitpulse/   -> Register a new account.

No Apache? From this folder run:  php -S localhost:8000   then open http://localhost:8000
(MySQL must still be running and schema.sql imported.)

Files: index.html (React frontend, built) | api/db.php (connection) | api/index.php (register, login, CRUD) | schema.sql
Frontend source: fitpulse-source/ (npm install, npm run dev – proxies /api to http://localhost/fitpulse)
