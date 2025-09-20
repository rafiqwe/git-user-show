const inputBox = document.querySelector('#inputBox') as HTMLInputElement;
const mainContainer =document.querySelector('#mainContainer') as HTMLElement;
const form = document.querySelector('#form') as HTMLFormElement;

interface IUser {
    id: string,
    avatar_url:string,
    login:string,
    url:string
}

const myCustomFetcher = async <T>(url:string, options?: RequestInit  ) : Promise<T> => {
    try {
        const res = await fetch(url, options)
        const data = await res.json()
        return data
    } catch (error) {
        console.log('fetch error:', error);
    }

}

const singleData = (data: IUser) => {
    mainContainer.insertAdjacentHTML(
        'beforeend',
        `
        <div class="w-70  overflow-hidden h-60 rounded-2xl">
          <div class="w-full  h-[70%]">
            <img class="w-full h-full object-cover" src="${data.avatar_url}" alt="">
          </div>
          <div class="w-full h-[30%] px-3 flex items-center justify-between">
            <h1>name:</h1>
            <h1>${data.login}</h1>
          </div>
        </div>

        `
    )
}

const fetchUserData = async (url: string): Promise<void> => {
   const userData = await myCustomFetcher<IUser[]>(url, {});
   for (const singleUserData of userData) {
        singleData(singleUserData)
   }
}


form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const searchItem = inputBox.value.trim().toLowerCase();

    try {
        const url = 'https://api.github.com/users';
        const userData = await myCustomFetcher<IUser[]>(url, {})

        const matchingUser =  userData.filter((user) => {
            return user.login.toLowerCase().includes(searchItem) ;
        });

        mainContainer.innerHTML = ''

        if(matchingUser.length === 0){
            mainContainer.insertAdjacentHTML(
                'beforeend',
                `
                    <p class='text-xl text-red-500'>Not matching user found.</p>
                `
            )
        }else{
            for (const singleUserData of matchingUser) {
                singleData(singleUserData)
            }
        }

    } catch (error) {
        console.log(error);
        
    }
})


fetchUserData('https://api.github.com/users')