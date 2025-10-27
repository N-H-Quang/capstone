export default class ApiServices {
    getListProductApi() {
        const promise = axios({
            url: "https://68fe253f7c700772bb12ef9f.mockapi.io/Products",
            method: "GET",
        });

        return promise;
    }
}