import re
number=input("vvedite virazhenie")

def stringTOtoken(string:str)->list:
    return  re.findall(r'\d+|[+*/-]',string)

def first(token):
    left=second(token)
    while token and token[0] in "+-":
        znak=token.pop(0)
        right=second(token)
        left=left+right if znak=="+" else left-right
    return left
        
def second(token):
    left = calc_number(token)
    while token and token[0] in "*/":
        znak=token.pop(0)
        right=calc_number(token)
        left=left*right if znak=="*" else left/right
    return left

def calc_number(token):
    yu=token.pop(0)
    return float(yu)

print(first(stringTOtoken(number)))