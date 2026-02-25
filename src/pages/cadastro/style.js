import styled from "styled-components";

export const MainContainer = styled.main`
    display: flex;
    justify-content: space-between;
    width: 100%;
    max-width: 80%;
    margin: 7.5rem auto;
`

export const TextContainer = styled.div`
    max-width: 390px; 
`

export const Title = styled.h3`
    font-size: 2rem;
    font-weight: 700;
    font-style: bold;
`

export const Subtitle = styled.p`
    font-size: 1.2rem;
    font-weight: 400;
`

export const Wrapper = styled.div`
    max-width: 375px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
`

export const Form = styled.form`
    width: 100%;
    display: flex;
    flex-direction: column;
`

export const SignIn = styled.a`
    font-size: 0.875rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
`

export const MakeLogin = styled.span`
    font-size: 0.875rem;
    font-weight: 700;
    color: #23dd7a;
    cursor: pointer;
`