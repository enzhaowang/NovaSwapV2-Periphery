const hre = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners()
    const balance = await ethers.provider.getBalance(deployer.address);

    console.log("Balance:", ethers.formatEther(balance), "ETH");
    console.log(`Call contracts to ${network.name} with the account:${deployer.address}`)

    const baseSepoliaWETHAddress = "0x4200000000000000000000000000000000000006"
    const factoryAddress = "0x26a6F6937407C49bfca7D5DECefB4BFEfa2E8076"


    const NovaSwapV2RouterContract = await hre.ethers.getContractFactory("NovaSwapV2Router02");
    const NovaSwapV2RouterContract = await NovaSwapV2RouterContract.deploy(factoryAddress, baseSepoliaWETHAddress);
    await NovaSwapV2RouterContract.waitForDeployment();
    const routerAddress = await NovaSwapV2RouterContract.getAddress()
    console.log('NovaSwapV2Router contract address', routerAddress)

}


main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
