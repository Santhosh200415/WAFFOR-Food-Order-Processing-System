package com.food.camunda_service.workflow;

import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component("paymentDelegate")
public class PaymentDelegate implements JavaDelegate {

    @Override
    public void execute(DelegateExecution execution) {

        Long orderId = ((Number) execution.getVariable("orderId")).longValue();

        RestTemplate restTemplate = new RestTemplate();

        String response =
                restTemplate.getForObject(
                        "http://localhost:8081/api/payments/process",
                        String.class);

        restTemplate.put(
                "http://localhost:8080/api/orders/" +
                orderId +
                "/status/PAYMENT_SUCCESS",
                null
        );

        System.out.println(response);
    }
}
