import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000';

export const scanAPI = (url) => {
  return axios.post(`${BASE_URL}/scan`, { url });
};

export const crawlAPI = (url) => {
  return axios.post(`${BASE_URL}/crawl`, { url });
};

export const reportAPI = (url) => {
  return axios.post(`${BASE_URL}/report`, { url });
};
