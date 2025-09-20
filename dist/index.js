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
const singleData = (data) => {
    mainContainer.insertAdjacentHTML('beforeend', `
        <div class="w-70  overflow-hidden h-60 rounded-2xl">
          <div class="w-full  h-[70%]">
            <img class="w-full h-full object-cover" src="${data.avatar_url}" alt="">
          </div>
          <div class="w-full h-[30%] px-3 flex items-center justify-between">
            <h1>name:</h1>
            <h1>${data.login}</h1>
          </div>
        </div>

        `);
};
const fetchUserData = async (url) => {
    const userData = await myCustomFetcher(url, {});
    for (const singleUserData of userData) {
        singleData(singleUserData);
    }
};
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const searchItem = inputBox.value.trim().toLowerCase();
    try {
        const url = 'https://api.github.com/users';
        const userData = await myCustomFetcher(url, {});
        const matchingUser = userData.filter((user) => {
            return user.login.toLowerCase().includes(searchItem);
        });
        mainContainer.innerHTML = '';
        if (matchingUser.length === 0) {
            mainContainer.insertAdjacentHTML('beforeend', `
                    <p class='text-xl text-red-500'>Not matching user found.</p>
                `);
        }
        else {
            for (const singleUserData of matchingUser) {
                singleData(singleUserData);
            }
        }
    }
    catch (error) {
        console.log(error);
    }
});
fetchUserData('https://api.github.com/users');
export {};
//# sourceMappingURL=index.js.map