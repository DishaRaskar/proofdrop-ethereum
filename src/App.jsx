import { ethers } from "ethers";
import { useState } from "react";
import { Lock, Gift, Wallet } from "lucide-react";
import { CONTRACT_ADDRESS, ABI } from "./config";

function App() {
  const [secret, setSecret] = useState("");
  const [amount, setAmount] = useState("");
  const [claimSecret, setClaimSecret] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  async function connect() {
    if (!window.ethereum) {
      alert("MetaMask not detected. Open in Chrome with MetaMask installed");
      return;
    }

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      setIsConnected(true);
      alert("Wallet connected");
    } catch (err) {
      console.error(err);
      alert("User rejected connection");
    }
  }

  async function createDrop() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

    const hash = ethers.keccak256(ethers.toUtf8Bytes(secret));
    await contract.createDrop(hash, ethers.parseUnits(amount, 18));
    alert("Drop created");
  }

  async function claim() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

    await contract.claim(claimSecret);
    alert("Claimed");
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    wrapper: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    title: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px',
      marginBottom: '15px'
    },
    h1: {
      fontSize: '56px',
      fontWeight: '700',
      color: 'white',
      margin: 0
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '18px'
    },
    connectButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 32px',
      fontSize: '18px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      margin: '0 auto 50px',
      transition: 'all 0.3s ease',
      background: isConnected ? '#10b981' : 'white',
      color: isConnected ? 'white' : '#667eea',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
    },
    cardsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginBottom: '40px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '35px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '30px'
    },
    iconBox: {
      padding: '12px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    iconBoxPurple: {
      background: '#8b5cf6'
    },
    iconBoxPink: {
      background: '#ec4899'
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: 'white',
      margin: 0
    },
    inputGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '14px',
      fontWeight: '500',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '14px',
      fontSize: '16px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '10px',
      background: 'rgba(255, 255, 255, 0.1)',
      color: 'white',
      outline: 'none',
      transition: 'all 0.3s ease',
      boxSizing: 'border-box'
    },
    submitButton: {
      width: '100%',
      padding: '14px',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      color: 'white',
      marginTop: '10px'
    },
    createButton: {
      background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
    },
    claimButton: {
      background: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
      boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)'
    },
    footer: {
      textAlign: 'center',
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '14px',
      marginTop: '40px'
    },
    spacer: {
      height: '64px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div style={styles.title}>
            <Lock size={48} color="rgba(255, 255, 255, 0.9)" />
            <h1 style={styles.h1}>ProofDrop</h1>
          </div>
          <p style={styles.subtitle}>Secure token airdrops with cryptographic proof</p>
        </div>

        <button 
          onClick={connect} 
          style={styles.connectButton}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Wallet size={24} />
          {isConnected ? "Wallet Connected" : "Connect Wallet"}
        </button>

        <div style={styles.cardsContainer}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{...styles.iconBox, ...styles.iconBoxPurple}}>
                <Gift size={24} color="white" />
              </div>
              <h3 style={styles.cardTitle}>Create Drop</h3>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Secret Phrase</label>
              <input
                type="text"
                placeholder="Enter a secret phrase..."
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                style={styles.input}
                onFocus={(e) => e.target.style.border = '1px solid rgba(139, 92, 246, 0.5)'}
                onBlur={(e) => e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)'}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Amount (Tokens)</label>
              <input
                type="text"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={styles.input}
                onFocus={(e) => e.target.style.border = '1px solid rgba(139, 92, 246, 0.5)'}
                onBlur={(e) => e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)'}
              />
            </div>

            <button
              onClick={createDrop}
              style={{...styles.submitButton, ...styles.createButton}}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.6)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.4)';
              }}
            >
              Create Drop
            </button>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{...styles.iconBox, ...styles.iconBoxPink}}>
                <Lock size={24} color="white" />
              </div>
              <h3 style={styles.cardTitle}>Claim Drop</h3>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Secret Phrase</label>
              <input
                type="text"
                placeholder="Enter the secret phrase..."
                value={claimSecret}
                onChange={(e) => setClaimSecret(e.target.value)}
                style={styles.input}
                onFocus={(e) => e.target.style.border = '1px solid rgba(236, 72, 153, 0.5)'}
                onBlur={(e) => e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)'}
              />
            </div>

            <div style={styles.spacer}></div>

            <button
              onClick={claim}
              style={{...styles.submitButton, ...styles.claimButton}}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(236, 72, 153, 0.6)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(236, 72, 153, 0.4)';
              }}
            >
              Claim Tokens
            </button>
          </div>
        </div>

        <div style={styles.footer}>
          <p>Powered by Ethereum Smart Contracts</p>
        </div>
      </div>
    </div>
  );
}


export default App;