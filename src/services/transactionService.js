import api from "./api";

const getMyTransactions = async () => {

    const response = await api.get(
        "/transactions/my-transactions"
    );

    return response.data;
};

const transactionService = {

    getMyTransactions
};

export default transactionService;