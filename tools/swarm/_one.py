def page_items(payload):
    return None

assert page_items({'data': [1, 2]}) == [1, 2]
assert page_items({}) == []
