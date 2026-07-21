# Development

pasos para levantar la app en desarrollo

1. levantar la base de datos 
´´´
docker compose up -d
´´´

2. Renombrer el .env.template a .env
3. Remplazar las variables de entorno
4.
4. Ejecutar el SEED para [crear la base de datos local](http://localhost:3000/api/seed)

# prisma commnads

npx prisma init
npx prisma migrate dev
npx prisma generate

npm install dotenv
npm install prisma @prisma/client


# Prod

# Stage