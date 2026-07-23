import logging
import time

from fastapi import Request

logging.basicConfig(

    filename="app/logs/app.log",

    level=logging.INFO,

    format="%(asctime)s %(levelname)s %(message)s"
)

logger = logging.getLogger(__name__)


async def log_requests(request: Request, call_next):

    start = time.time()

    response = await call_next(request)

    process_time = round(time.time() - start, 4)

    logger.info(

        f"{request.method} "

        f"{request.url.path} "

        f"{response.status_code} "

        f"{process_time}s"

    )

    return response