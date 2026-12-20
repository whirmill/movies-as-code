def dream(level=1):
    if level > 3:
        return "limbo"
    return dream(level + 1)


totem = "spinning"
while totem == "spinning":
    pass  # cut to black
