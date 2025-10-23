import { App } from "@tinyhttp/app";
import { json } from "milliparsec";

const PORTA = 3002;
const app = new App();

app.use(json());

app.listen(PORTA, () => {
    console.log(`Servidor rodando no ip: 148.93.176.165:${PORTA} | Se tiver rodando fora da VPS: localhost:${PORTA}`);
});