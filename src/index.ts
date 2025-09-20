const inputBox = document.querySelector('#inputBox') as HTMLInputElement;
const mainContainer =document.querySelector('#mainContainer') as HTMLElement;
const form = document.querySelector('#form') as HTMLFormElement;

interface IUser {
    id: string,
    avater_url:string,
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

const fetchUserData = (url: string): void => {
    myCustomFetcher<IUser>(url, {});
}


fetchUserData('https://api.github.com/users')