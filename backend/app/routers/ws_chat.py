from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.websockets.manager import manager

router = APIRouter()


@router.websocket("/ws/chat/{user_id}")
async def chat_socket(websocket: WebSocket, user_id: int):

    await manager.connect(user_id, websocket)

    try:
        while True:
            data = await websocket.receive_json()

            receiver_id = data["receiver_id"]
            message = data["message"]

            # send to receiver instantly
            await manager.send_personal_message(
                user_id=receiver_id,
                message={
                    "type": "dm",
                    "from": user_id,
                    "message": message
                }
            )

    except WebSocketDisconnect:
        manager.disconnect(user_id, websocket)