import { constants } from "../constants";
import { RouteHandler } from "../types/route";
import { joinUrls } from "../utils";
import controllers from "../controllers";
import { verifyMiddleware } from "../middlewares";
const serviceLoader: RouteHandler[] = [

  {
    path: joinUrls([constants.urls.sessions.check().path]),
    method: constants.urls.sessions.check().method,
    handlers: [controllers.sessions.checkServiceHealth],   
  }, 
  {
    path: joinUrls([constants.urls.sessions.createSession().path]),
    method: constants.urls.sessions.createSession().method,
    handlers: [verifyMiddleware.addSessionInput, controllers.sessions.addSession],
  },
//   {
//     path: joinUrls([constants.urls.sessions.decryptData().path]),
//     method: constants.urls.sessions.decryptData().method,
//     handlers: [controllers.sessions.internopayDEcryption],
//   },
];

export default serviceLoader;
