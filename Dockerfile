FROM node
RUN mkdir -p /home/app

COPY ./app /home/app
WORKDIR /home/app
RUN npm install

CMD ["node","/home/app/server.js"]
