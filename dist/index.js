const inputBox = document.querySelector('#inputBox');
const mainContainer = document.querySelector('#mainContainer');
const form = document.querySelector('#form');
const myCustomFetcher = async (url, options) => {
    try {
        const res = await fetch(url, options);
        const data = await res.json();
        return data;
    }
    catch (error) {
        console.log('fetch error:', error);
    }
};
const fetchUserData = (url) => {
    myCustomFetcher(url, {});
};
fetchUserData('https://api.github.com/users');
export {};
//# sourceMappingURL=index.js.map