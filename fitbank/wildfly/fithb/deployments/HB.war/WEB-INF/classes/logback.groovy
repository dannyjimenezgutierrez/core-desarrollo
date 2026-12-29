import ch.qos.logback.classic.encoder.PatternLayoutEncoder
import ch.qos.logback.core.ConsoleAppender

import static ch.qos.logback.classic.Level.DEBUG
import static ch.qos.logback.classic.Level.INFO

appender("STDOUT", ConsoleAppender) {
    encoder(PatternLayoutEncoder) {
        pattern = "[%thread] %highlight(%-5level) %cyan(%logger{15}) - %msg %n"
    }
}

logger("com.fitbank", INFO)
logger("com.fitbank.common.properties.PropertiesHandler", ERROR)
logger("com.fitbank.common.helper.XmlHelper", ERROR)

root(INFO, [ "STDOUT" ])
