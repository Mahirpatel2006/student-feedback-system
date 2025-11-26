import axios from "axios";

export default async function getrole (request: any) {
    try {
        const res = await axios.get("/api/getrole");
        console.log(res.data.Role);
        return res.data.Role;
    } catch (error) {
        console.log(error);
    }
};