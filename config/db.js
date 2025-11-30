import { Pool } from 'pg';
import 'dotenv/config'; 

export const pool = new Pool({ 
 user: process.env.PG_USER,
 host: process.env.PG_HOST,
 database: process.env.PG_DATABASE,
 password: process.env.PG_PASSWORD,
 
 port: parseInt(process.env.PG_PORT || '5432', 10),
});

pool.on('connect', () => {
 console.log('Database connected successfully!');
});

pool.on('error', (err) => {
 console.error('❌ Database connection error:', err.stack);
 process.exit(1); 
});