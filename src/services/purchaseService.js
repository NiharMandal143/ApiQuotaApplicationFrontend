import api from "./api";

const buyPack = async (purchaseData) => {

    const response = await api.post(

        "/purchases/buy",

        purchaseData
    );

    return response.data;
};

const purchaseService = {

    buyPack
};

export default purchaseService;