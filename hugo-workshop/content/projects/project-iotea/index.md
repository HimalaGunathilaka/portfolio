---
title: "Tea Withering Assistant"
date: 2026-06-01
draft: false
summary: "A device to detect the optimal moisture level of withering tea."
tags: ["ESP32","Arduino", "MQTT", "GitHub Actions"]
---

## Project Gallery
{{< slideshow folder="gallery/" >}}

## Overview
This is a project done for SLIOT-2026. 
In the withering stage of tea, it is important to know when to stop the fans and when to turnover the leaves. Currently in Sri Lanka it is done by human supervision. It is dependant on mainly experience and manual checking to find the optimal state. \
The project involves on attaching a camera based device overheading the tea bed, which takes pictures  of the tea leaves for every 2 to 5 minutes, send it to a server (locally or cloud hosted), where a classification model classify and send notification whether the tea is in optimal withering condition or not.

