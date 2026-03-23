# ml_model.py

def predict_demand(day):
    if day in ["Saturday", "Sunday"]:
        return "HIGH"
    return "MEDIUM"


def prioritize_donation(quantity, hours_since_cooked):
    score = 0
    
    # More quantity = higher priority
    score += quantity * 0.5
    
    # Fresher food = higher priority
    if hours_since_cooked <= 2:
        score += 50
    elif hours_since_cooked <= 4:
        score += 30
    else:
        score += 10
        
    return score