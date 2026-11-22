import RSA_Encryption as rsa

def saveFile(saveInfo):
    split = rsa.calculate_RSA(418303654958419, 282097943011099)
    e, d, n = split["e"], split["d"], split["n"]