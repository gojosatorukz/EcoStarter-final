// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "@openzeppelin/contracts/access/Ownable.sol";
interface IEcoToken {
    function mint(address to, uint256 amount) external;
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}
contract CrowdFunding is Ownable { 
    IEcoToken public token;

    struct Campaign {
        address owner;
        string title;
        string description;
        uint256 target;
        uint256 deadline;
        uint256 amountCollected;
        string image;
        address[] donators;
        uint256[] donations;
        bool isPromoted; 
    }

    mapping(uint256 => Campaign) public campaigns;
    uint256 public numberOfCampaigns = 0;
    
    uint256 public PROMOTION_COST = 50 * 10**18; 

    constructor(address _tokenAddress) Ownable(msg.sender) {
        token = IEcoToken(_tokenAddress);
    }

    function createCampaign(
        address _owner, 
        string memory _title, 
        string memory _description, 
        uint256 _target,
        uint256 _deadline,
        string memory _image
    ) public returns (uint256) {
        require(_deadline > block.timestamp, "Deadline must be in future");

        Campaign storage campaign = campaigns[numberOfCampaigns];
        campaign.owner = _owner;
        campaign.title = _title;
        campaign.description = _description;
        campaign.target = _target;
        campaign.deadline = _deadline;
        campaign.amountCollected = 0;
        campaign.image = _image;
        campaign.isPromoted = false; 

        numberOfCampaigns++;
        return numberOfCampaigns - 1;
    }

    function donateToCampaign(uint256 _id) public payable {
        uint256 amount = msg.value;
        Campaign storage campaign = campaigns[_id];

        require(amount > 0, "Donation > 0");
        require(block.timestamp < campaign.deadline, "Campaign ended");

        campaign.donators.push(msg.sender);
        campaign.donations.push(amount);
        campaign.amountCollected += amount;

        uint256 fee = (amount * 5) / 100; 
        uint256 toOwner = amount - fee;   

        (bool sentOwner,) = payable(campaign.owner).call{value: toOwner}("");
        require(sentOwner, "Failed to send to campaign owner");

        (bool sentAdmin,) = payable(owner()).call{value: fee}(""); 
        require(sentAdmin, "Failed to send fee");

        uint256 tokensToReward = amount * 100; 
        token.mint(msg.sender, tokensToReward);
    }

    function promoteCampaign(uint256 _id) public {
        bool success = token.transferFrom(msg.sender, address(this), PROMOTION_COST);
        require(success, "Payment failed (Approve needed?)");
        
        campaigns[_id].isPromoted = true;
    }

    function getCampaigns() public view returns (Campaign[] memory) {
        Campaign[] memory allCampaigns = new Campaign[](numberOfCampaigns);
        for(uint i = 0; i < numberOfCampaigns; i++) {
            allCampaigns[i] = campaigns[i];
        }
        return allCampaigns;
    }
}