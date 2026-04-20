import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 3000,
});

//请求拦截
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    //可以在这里添加请求头
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
//响应拦截

service.interceptors.response.use(
  (response: AxiosResponse) => {
    //可以在这里处理响应数据
    const res = response.data;
    console.log('响应拦截===', response.data);
    if (!res.success) {
      window.alert(res.message || '请求错误');
      //可以在这里处理错误

      return Promise.reject(res.message || 'Error');
    }
    return res.data;
  },
  (error) => {
    //可以在这里处理错误
    return Promise.reject('Error');
  },
);
export default service;
