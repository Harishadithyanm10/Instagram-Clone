import cloudinary.uploader


def upload_file(file, folder="insta_clone"):
    result = cloudinary.uploader.upload(
        file,
        folder=folder,
        resource_type="auto"  # images + videos both
    )

    return {
        "url": result.get("secure_url"),
        "public_id": result.get("public_id")
    }