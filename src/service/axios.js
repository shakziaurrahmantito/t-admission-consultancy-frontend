import axios from "axios";
const myAxios = axios.create({
	baseURL : 'https://endesk.net/backend/public/api/'
});

export default myAxios;