import RSA_Encryption as rsa
import base64
from datetime import datetime

def saveFile(saveInfo):
    split = rsa.calculate_RSA(418303654958419, 282097943011099)
    e, d, n = split["e"], split["d"], split["n"]
    
    content = f"CC-EX-SF{saveInfo.to_py()}v1.0"
    ciphertext = rsa.encrypt_RSA(content, e, n)
    block_size = (n.bit_length() + 7) // 8
    raw_bytes = bytearray()
    
    for num in ciphertext:
        raw_bytes.extend(num.to_bytes(block_size, "big"))

    safe_save_text = base64.b64encode(raw_bytes).decode("ascii")
    
    timestamp = datetime.now().strftime("%Y-%m-%d-%H-%M-%S")
    filename = f"SaveFile-{timestamp}.txt"
    
    with open(filename, 'w')as f:
        f.write(safe_save_text)
        
    return filename
        