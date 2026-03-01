import axios from 'axios';
import { BASE_URL } from '../config'; 

class HttpService {
    constructor() {
        this.axiosInstance = axios.create({
            baseURL: BASE_URL,
            headers: {
                'Content-Type': 'application/json'
            },
        });
        this.setupInterceptors();
    }

    static getInstance() {
        if (!HttpService.instance) {
            HttpService.instance = new HttpService();
        }
        return HttpService.instance;
    }

    setupInterceptors() {
        // Interceptador de solicitud para agregar el token a los encabezados
        this.axiosInstance.interceptors.request.use(
            (config) => {
                // Lógica para obtener el token de autenticación
                const token = this.getToken();
                if (config.url !== 'usuario/login' && config.url !== 'usuario/signup' && token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                // Para enviar las imágenes en el registro de mascotas
                if (config.method === 'post' && (config.url.endsWith('mascota') || config.url.endsWith('signup'))) {
                    config.headers['Content-Type'] = "multipart/form-data";
                }

                return config;
            },
            (error) => Promise.reject(error),
        );

        // Interceptador de respuesta
        this.axiosInstance.interceptors.response.use(
            (response) => response,
            async (error) => {
                // Si es un error 401 (no autorizado)
                if (error?.response?.status === 401) {
                    // Si es un error 401 redireccionar al inicio de sesión solo si no se ha redireccionado ya
                    if (!error.config?.skipInterceptor) {
                        window.location.href = '/login';
                        error.config.skipInterceptor = true;
                        return Promise.reject(error);
                    }
                   
                }
                return Promise.reject(error);
            },
        );
    }

    getToken() {
        return window.localStorage.getItem('accessToken');
    }

    isLoggedIn() {
        return this.getToken() ? true : false;
    }

    isRefugioRole() {
        return window.localStorage.getItem('role') === 'Refugio';
    }

    async get(url, params) {
        try {
            const response = await this.axiosInstance.get(url, { params });
            return response.data;
        } catch (error) {
            throw new Error(httpService.formatError(error.response.data.error));
        }
    }

    async post(url, data) {
        try {
            const response = await this.axiosInstance.post(url, data);
            return response.data;
        } catch (error) {
            throw new Error(httpService.formatError(error.response.data.error));
        }
    }

    async put(url, data) {
        try {
            const response = await this.axiosInstance.put(url, data);
            return response.data;
        } catch (error) {
            throw new Error(httpService.formatError(error.response.data.error));
        }
    }

    async patch(url, data) {
        try {
            const response = await this.axiosInstance.patch(url, data);
            return response.data;
        } catch (error) {
            throw new Error(httpService.formatError(error.response.data.error));
        }
    }

    async delete(url) {
        try {
            const response = await this.axiosInstance.delete(url);
            return response.data;
        } catch (error) {
            throw new Error(httpService.formatError(error.response.data.error));
        }
    }

    async login(email, contrasena, role) {
        try {
            const response = await httpService.post(role + '/login', { email, contrasena });
            // se extrae el token de la respuesta
            const accessToken = response.Token;
            // se almacena el token para peticiones posteriores
            window.localStorage.setItem('accessToken', accessToken);
            // se decodifica el token para extraer la info
            const decodedPayload = httpService.decodeToken(accessToken)
            // se almacenan el id del usuario para futuras peticiones
            window.localStorage.setItem('role', decodedPayload.rol);
            window.localStorage.setItem('userId', decodedPayload.userId)
            window.localStorage.setItem('userName', decodedPayload.nombre)
            window.localStorage.setItem('fotoPerfil', decodedPayload.fotoPerfil)
        } catch (error) {
            throw new Error(error);
        }
    }

    decodeToken(token) {
        const [, payloadBase64] = token.split('.');
        const decodedPayload = atob(payloadBase64);
        const payload = JSON.parse(decodedPayload);
        return payload;
    }

    async logout() {
        try {
            // Redirigir al usuario a la página de inicio de sesión
            window.location.href = '/login';
            // Eliminar el token de sesión almacenado
            window.localStorage.removeItem('accessToken');
            window.localStorage.removeItem('userId');
            window.localStorage.removeItem('userName');
            window.localStorage.setItem('role', 'Usuario');
            window.localStorage.removeItem('fotoPerfil')
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    }

    formatError(error) {
        let formattedErrorMessage = "";
        if (error && typeof error === 'object') {
            const errorMessages = [];
            for (let key in error) {
                if (Object.prototype.hasOwnProperty.call(error, key)) {
                    errorMessages.push(`${error[key]}`);
                }
            }
            formattedErrorMessage = errorMessages.join(`\n`);
        } else if (typeof error === 'string') {
            formattedErrorMessage = error;
        } else {
            formattedErrorMessage = 'Error desconocido';
        }
        return formattedErrorMessage;

    }
}

const httpService = HttpService.getInstance();

export default httpService;
