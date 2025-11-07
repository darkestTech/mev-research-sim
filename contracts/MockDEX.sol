// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title MockDEX
 * @notice A minimal Uniswap-style DEX used for MEV simulations.
 * It lets two ERC20 tokens be swapped at a simple ratio.
 *  !!! NOT FOR MAINNET USE !!!
 */

interface IERC20 {
    function transferFrom(address from, address to, uint amount) external returns (bool);
    function transfer(address to, uint amount) external returns (bool);
    function balanceOf(address account) external view returns (uint);
}

contract MockDEX {
    IERC20 public tokenA;
    IERC20 public tokenB;
    uint public reserveA;
    uint public reserveB;

    event Swapped(address indexed trader, address fromToken, address toToken, uint amountIn, uint amountOut);

    constructor(address _tokenA, address _tokenB, uint _reserveA, uint _reserveB) {
        tokenA = IERC20(_tokenA);
        tokenB = IERC20(_tokenB);
        reserveA = _reserveA;
        reserveB = _reserveB;
    }

    // naive constant-product swap simulation: x*y=k
    function swapAforB(uint amountAIn) external returns (uint amountBOut) {
        require(amountAIn > 0, "invalid amount");
        tokenA.transferFrom(msg.sender, address(this), amountAIn);

        uint newReserveA = reserveA + amountAIn;
        amountBOut = reserveB - ((reserveA * reserveB) / newReserveA);

        require(amountBOut > 0, "insufficient output");
        tokenB.transfer(msg.sender, amountBOut);

        reserveA = newReserveA;
        reserveB -= amountBOut;

        emit Swapped(msg.sender, address(tokenA), address(tokenB), amountAIn, amountBOut);
    }

    function swapBforA(uint amountBIn) external returns (uint amountAOut) {
        require(amountBIn > 0, "invalid amount");
        tokenB.transferFrom(msg.sender, address(this), amountBIn);

        uint newReserveB = reserveB + amountBIn;
        amountAOut = reserveA - ((reserveA * reserveB) / newReserveB);

        require(amountAOut > 0, "insufficient output");
        tokenA.transfer(msg.sender, amountAOut);

        reserveB = newReserveB;
        reserveA -= amountAOut;

        emit Swapped(msg.sender, address(tokenB), address(tokenA), amountBIn, amountAOut);
    }

    function getPriceAtoB(uint amountA) external view returns (uint) {
        return reserveB - ((reserveA * reserveB) / (reserveA + amountA));
    }

    function getPriceBtoA(uint amountB) external view returns (uint) {
        return reserveA - ((reserveA * reserveB) / (reserveB + amountB));
    }
}
