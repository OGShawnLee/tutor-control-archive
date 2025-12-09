package daima.gui.controller;

import javafx.beans.property.SimpleObjectProperty;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.fxml.FXML;
import javafx.scene.control.TableColumn;
import javafx.stage.Stage;

import daima.business.AuthClient;
import daima.business.dao.TutoredDAO;
import daima.business.dto.TutoredDTO;
import daima.common.UserDisplayableException;
import daima.gui.AlertFacade;

import java.util.ArrayList;

public class ReviewTutoredListCoordinatorController extends ReviewTutoredListController {
  @FXML
  protected TableColumn<TutoredDTO, String> columnTutorName;

  @Override
  protected void configureTableColumns() {
    super.configureTableColumns();
    columnTutorName.setCellValueFactory(data -> {
      String tutorName = data.getValue().getTutorName().orElse("Sin Tutor Asignado");
      return new SimpleObjectProperty<>(tutorName);
    });
  }

  public void setTableItems() {
    try {
      ArrayList<TutoredDTO> tutoredDTOList = TutoredDAO.getInstance().getAllByProgram(
        AuthClient.getInstance().getCurrentStaff().getProgramCoordinated().getID()
      );

      if (tutoredDTOList.isEmpty()) {
        AlertFacade.showErrorAndWait(
          "No es posible mostrar elementos porque no hay ninguno registrado en el sistema aún."
        );
      }

      ObservableList<TutoredDTO> tutoredDTOObservableList = FXCollections.observableList(tutoredDTOList);
      tableTutored.setItems(tutoredDTOObservableList);
      configureSearch(tutoredDTOObservableList);
    } catch (UserDisplayableException e) {
      AlertFacade.showErrorAndWait(
        "No ha sido posible recuperar información debido a un error en la base de datos, intente de nuevo más tarde"
      );
    }
  }

  public void onClickAssignTutored() {
    getSelectedItemFromTable(tableTutored).ifPresent(tutoredDTO -> {
      AssignTutoredController.displayAssignTutoredModal(tutoredDTO, this::setTableItems);
    });
  }

  public static void navigateToTutoredListPage(Stage currentStage) {
    navigateTo(currentStage, "Administración de Tutorados", "GUIReviewTutoredListCoordinatorPage");
  }
}