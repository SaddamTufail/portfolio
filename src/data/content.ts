const p=(name:string,cat:string,kind:string,art:string,text:string,features:string,tech:string,role='[YOUR ROLE]',status='[PROJECT STATUS]')=>({name,cat,kind,art,text,features,tech,role,status});
export const projects=[
p('Manufacturing ERP & Fabric Processing','Manufacturing ERP','Professional','flow','Enterprise applications supporting textile processing and production.','Work orders, fabric processing, inventory transactions, lab testing, quality workflows and reporting.','Oracle APEX, Oracle Database, SQL, PL/SQL, JasperReports','Enterprise application development'),
p('7 Skill Route','Field service management','[PROJECT TYPE]','route','Managing employees, routes, field operations and collections.','User access, route management, offline collection, Bluetooth receipt printing, service calls, mobile and web.','React Native, Node.js, REST APIs'),
p('PocketFlow','Personal finance','Personal product','bars','Expense tracking and financial organization.','Offline-first, multiple currencies including PKR, recurring transactions, budgets, reports, premium features.','[TECHNOLOGIES]'),
p('Biometric Payroll & Digital Signature','HR technology','[PROJECT TYPE]','print','An HR and payroll concept with biometric attendance and signatures.','Fingerprint attendance, employee identification, payroll workflows, signature capture.','Oracle APEX, Oracle Database, SQL, PL/SQL'),
p('AI Face Recognition Login','Computer vision','Experiment','face','An authentication experiment using face recognition.','Face recognition, identity verification, authentication workflows, application integration.','[TECHNOLOGIES]'),
p('Python Analytics Platform','Data analytics','[PROJECT TYPE]','bars','A read-only interface for exploring information through APIs.','Strictly read-only: no inserts, updates or deletes.','Python, FastAPI, React'),
p('POS & Inventory Management','Business software','[PROJECT TYPE]','flow','Point of sale and inventory application development.','Transactions, inventory tracking, reporting and operations.','Oracle APEX, Oracle Database, SQL, PL/SQL'),
p('Industrial IoT & Automation','Hardware and software','[PROJECT TYPE]','route','Development connecting devices, data and software.','Sensors, device connections and data flow into software systems.','Arduino, C/C++, Python'),
];
export const groups={
'Enterprise':'Oracle APEX, Oracle Database, SQL, PL/SQL, JasperReports, ERP development',
'Backend & APIs':'Python, FastAPI, Node.js, REST APIs, PostgreSQL, JWT, Role-based access',
'Frontend & Mobile':'JavaScript, React, React Native, HTML5, CSS3',
'Automation & IoT':'Playwright, Face recognition, Fingerprint integration, Digital signatures, Arduino, C/C++, Industrial IoT'};
export const journey=[['2023','Python Developer','LogicLeap Solutions, May to December 2023'],['2024','BS Computer Science','Federal Urdu University, CGPA 3.40/4.00'],['2024 to 2025','Oracle APEX Developer','Convex Consulting, January 2024 to April 2025'],['2025 to now','Oracle Developer','SAYA Weaving Mills, since May 2025']];
