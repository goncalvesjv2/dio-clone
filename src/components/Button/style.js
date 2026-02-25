import styled, { css } from "styled-components";

export const ButtonContainer = styled.button`
    background-color: #565656;
    border: none;
    border-radius: 22px;
    padding: 2px 24px;
    margin: 0 10px;
    color: #fff;
    font-size: 1.2rem;
    font-weight: 400;
    position: relative;

    ${({$variant}) => $variant !== "primary" && css`
        background-color: #e4105d;
        min-width: 167px;
        height: 33px;
        
        &::after {
            content: '';
            position: absolute;
            top: -5px;
            left: -6px;
            border: 1px solid #e4105d;
            border-radius: 22px;
            width: calc(100% + 10px);
            height: calc(100% + 10px);
        }
    `}
`