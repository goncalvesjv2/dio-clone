import styled from "styled-components";

export const HeaderContainer = styled.header`
    display: flex; 
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 3rem;
    background-color: #151515;
`

export const Container = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 3rem;
    max-width: 80%;
    margin: 0 auto;
`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
`

export const Menu = styled.a`
    text-decoration: none;
    font-weight: 400;
    font-size: 1.2rem;
    color: #fff;
    margin: 0 0.5rem;
`

export const InputContainer = styled.div`
    max-width: 175px;
    background-color: #2D2D37;
    padding: 2px 5px;
    height: 2rem;
    border-radius: 0.5rem;
    margin: 0 1rem;
    display: flex;
    align-items: center;
`

export const InputText = styled.input`
    background-color: transparent;
    border: none;
    color: #fff;
    width: 100%;
    font-size: 1rem;

    &::placeholder {
        color: #fff;
    }
`

export const UserPhoto = styled.img`
    height: 2rem;
    width: 2rem;
    border-radius: 50%;
    border: 3px solid #fff;
`