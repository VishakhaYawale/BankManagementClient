import { IoMdCloudDownload } from "react-icons/io";
import { IoFilterSharp } from "react-icons/io5";
import { useEffect, useState } from "react";
import axios from "axios";
import './HHeader.css';
import { downloadPDF } from "../utils/downloadPDF";

const HHeader = ({ retrived, setFilter }) => {
    const [transactions, setTransactions] = useState([]);
    const [totalDeposit, setTotalDeposit] = useState(0);
    const [totalSent, setTotalSent] = useState(0);
    const[showFilter,setShowFilter]=useState(false)
    
    const token = localStorage.getItem('token');


    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const { data } = await axios.get('http://localhost:8001/api/transactions', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setTransactions(data);

                const depositTotal = data
                    .filter(transaction => transaction.type === 'deposit')
                    .reduce((sum, transaction) => sum + transaction.amount, 0);

                const sentTotal = data
                    .filter(transaction => transaction.type === 'send')
                    .reduce((sum, transaction) => sum + transaction.amount, 0);

                setTotalDeposit(depositTotal);
                setTotalSent(sentTotal);

              retrived(totalDeposit, totalSent)
              //retrived(depositTotal,sentTotal)
            } catch (err) {
                console.error(err);
            }
        };

        fetchTransactions();
    }, [token, retrived]);

    return (
        <section className="main-header d-flex align-items-center justify-content-between p-3 my-2 bg-light rounded">
            <p className="transaction-time text-muted mb-0">All Transactions - All Time</p>


            <div className="action-icons d-flex align-items-center gap-2 position-relative">

                
                <IoMdCloudDownload size={32} className="icon p-2 rounded bg-light text-primary" onClick={downloadPDF} />
                <IoFilterSharp size={32} className="icon p-2 rounded bg-light text-primary" onClick={()=>setShowFilter(!showFilter)} />

                {showFilter && (
                    <div className="filter-dropdown">
                        <button onClick={()=>{setFilter('all'); setShowFilter(false);}}>
                            All
                        </button>
                        <button onClick={()=>{setFilter("deposit"); setShowFilter(false);}}>
                            Deposit
                        </button>
                        <button onClick={()=>{setFilter("send"); setShowFilter(false);}}>
                            Send
                        </button>
                        </div>
                )}
            </div>
        </section>
    );
}

export default HHeader;