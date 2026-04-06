import { createContext, useState, type ReactNode } from "react";

interface ReactNodeInterface{
    children: ReactNode
}

interface IUserContext {
    username: string | null;
    setUsername: React.Dispatch<React.SetStateAction<string | null>>
}

export const UserContext = createContext<IUserContext>({
    username: null,
    setUsername: () => {}
})


export const UserContextProvider = ({children}: ReactNodeInterface) => {
    const [username, setUsername] = useState<string | null>(null)

    return (
        <UserContext.Provider value={{username, setUsername}} >
            {children}
        </ UserContext.Provider >
    )
}
