from profile_validator import is_notified


# Case 1: notifications turned on
def test_returns_true_when_notifications_on():
    user = {"id": 1, "username": "amina", "settings": {"notifications": True}}
    assert is_notified(user) is True


# Case 2: no settings at all
def test_returns_false_when_settings_missing():
    user = {"id": 2, "username": "brian"}
    assert is_notified(user) is False


# Case 3: settings exist but don't mention notifications
def test_returns_false_when_notifications_missing():
    user = {"id": 3, "username": "chebet", "settings": {}}
    assert is_notified(user) is False


# Case 4: notifications turned off
def test_returns_false_when_notifications_off():
    user = {"id": 4, "username": "daudi", "settings": {"notifications": False}}
    assert is_notified(user) is False


# Case 5: settings key is there but holds None (bad data)
def test_returns_false_when_settings_is_none():
    user = {"id": 5, "username": "esther", "settings": None}
    assert is_notified(user) is False


# Case 6: notifications key is there but holds None (bad data one level down)
def test_returns_false_when_notifications_is_none():
    user = {"id": 6, "username": "faith", "settings": {"notifications": None}}
    assert is_notified(user) is False
