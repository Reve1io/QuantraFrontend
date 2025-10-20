import {useEffect, useState} from "react";

import { quantraApi } from '/src/services/api.jsx';

export default function useLogin() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchData = async () => {
            try {
                setLoading(true);
                console.log("Запрос отправлен...")
                const response = await quantraApi.loginUser();
                setData(response);
            } catch (error) {
                console.error(error);
                setError(error);
            } finally {
                console.log("Пользователь успешно залогинен")
            }
        }
        fetchData();
    }, []);

    return {
        userData: data,
        loading,
        error
    };
}