import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 1rem 0;
`

export const UserPhoto = styled.img`
    width: 2rem;
    height: 2rem;
    border-radius: 50%; 
    border: 3px solid #fff;
    margin-right: 0.5rem;
`

export const UserName = styled.p`
    font-size: 1.2rem;
    font-weight: 700;
    font-style: bold;
`

export const Score = styled.div`
    width: 100%;
    height: 9px;
    background: #fff;
    border-radius: 5px;
    margin-top: 0.25rem;
    position: relative;

    &::after {
        content: '';
        background: #23DD7A;
        position: absolute;
        top: 0;
        left: 0;
        width: ${({$percentual}) => $percentual}%;
        height: 9px;
        border-radius: 5px;
    }
` 